// script.js

(async () => {
  // Crear un array de años del 1995 al 2020
  const years = Array.from({ length: 2020 - 1995 + 1 }, (_, i) => 1995 + i);

  // Obtener datos de pobreza desde la API del Banco Mundial
  const headcounts = await Promise.all(
    years.map(async (year) => {
      const res = await fetch(`https://api.worldbank.org/pip/v1/pip?country=PER&year=${year}&format=json`);
      const data = await res.json();
      return data[0]?.headcount ?? null;
    })
  );

  // Crear el gráfico con Highcharts
  Highcharts.chart('container', {
    chart: {
      type: 'line',
      zoomType: 'x'
    },

    title: {
      text: 'Evolución de la Tasa de Pobreza en Perú',
      align: 'left'
    },

    subtitle: {
      text: 'Fuente: API PIP - Banco Mundial',
      align: 'left'
    },

    yAxis: {
      title: {
        text: 'Tasa de pobreza (%)'
      },
      labels: {
        formatter: function () {
          return (this.value * 100).toFixed(1) + '%';
        }
      }
    },

    xAxis: {
      categories: years,
      accessibility: {
        rangeDescription: 'Años del 1995 al 2020'
      },
      title: {
        text: 'Año'
      }
    },

    legend: {
      layout: 'vertical',
      align: 'right',
      verticalAlign: 'middle'
    },

    plotOptions: {
      series: {
        label: {
          connectorAllowed: false
        }
      }
    },

    tooltip: {
      valueDecimals: 2,
      formatter: function () {
        return `<b>Año:</b> ${this.x}<br><b>Pobreza:</b> ${(this.y * 100).toFixed(2)}%`;
      }
    },

    series: [{
      name: 'Pobreza (headcount)',
      data: headcounts,
      color: '#0077cc',
      marker: {
        enabled: true,
        radius: 4
      }
    }],

    responsive: {
      rules: [{
        condition: {
          maxWidth: 500
        },
        chartOptions: {
          legend: {
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom'
          }
        }
      }]
    },

    credits: {
      enabled: false
    }
  });
})();
