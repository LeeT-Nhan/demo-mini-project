export interface Slider {
	id: number
	title: string
	image: string
	description: string
}
export const sliders: Slider[] = [
	{   
        id: 1,
        title: 'Vo Nguyen Ha Anh',
        image: '/images/emiu.jpg', 
        description: ' Xinh dep vo cung' 
    },
    {
        id: 2,
        title: 'New York',
        image: '/images/imgi_2_ny.jpg',
        description: ' The atmosphere in New York is lorem ipsum.' 
    },
    {
        id: 3,
        title: 'Los Angeles',
        image: '/images/imgi_1_la.jpg',
        description: ' The atmosphere in Los Angeles is lorem ipsum.'
    },
    {
        id: 4,
        title: 'Chicago',
        image: '/images/imgi_3_chicago.jpg',
        description: ' The atmosphere in Chicago is lorem ipsum.'
    }
]
