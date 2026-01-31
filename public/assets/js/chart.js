$(document).ready(function() {

	// Bar Chart
	
	Morris.Bar({
		element: 'age-chart',
		data: [
			{ y: '25-30', a: 100, b: 65 },
			{ y: '31-40', a: 75,  b: 65 },
			{ y: '41-50', a: 50,  b: 40 },
			{ y: '51-60', a: 75,  b: 65 },
			{ y: '60+', a: 50,  b: 40 },
			
		],
		xkey: 'y',
		ykeys: ['a'],
		labels: ['Total Income', 'Total Outcome'],
		lineColors: ['#FF7849','#FF7849'],
		lineWidth: '3px',
		barColors: ['#FF7849','#FF7849'],
		resize: true,
		barShape: 'soft',
	
		grid : false
	});

	Morris.Bar({
		element: 'edu-chart',
		data: [
			{ y: 'Masters', a: 100, b: 65 },
			{ y: 'Bachelors', a: 75,  b: 65 },
			{ y: 'HSC', a: 50,  b: 40 },
			{ y: 'SSC', a: 75,  b: 65 },
			{ y: 'JSC+', a: 50,  b: 40 },
			
		],
		xkey: 'y',
		ykeys: ['a'],
		labels: ['Total Income', 'Total Outcome'],
		lineColors: ['#ff9b44','#fc6075'],
		lineWidth: '3px',
		barColors: ['#2E2A77'],
		resize: true,
		horizontal :true,
		barShape: 'soft',
		grid : false
	});
	
	// Line Chart
	
	Morris.Line({
		element: 'line-charts',
		data: [
			{ y: '2006', a: 50, b: 90 },
			{ y: '2007', a: 75,  b: 65 },
			{ y: '2008', a: 50,  b: 40 },
			{ y: '2009', a: 75,  b: 65 },
			{ y: '2010', a: 50,  b: 40 },
			{ y: '2011', a: 75,  b: 65 },
			{ y: '2012', a: 100, b: 50 }
		],
		xkey: 'y',
		ykeys: ['a', 'b'],
		labels: ['Total Sales', 'Total Revenue'],
		lineColors: ['#ff9b44','#fc6075'],
		lineWidth: '3px',
		resize: true,
		redraw: true
	});
		
});