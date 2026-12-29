import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "エルフーン",
		'zh-tw': "風妖精"
	},

	illustrator: "KYUPIYAMA",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		ja: "日の光を 浴びるたび 綿が  膨らんでいく。 膨らみすぎると  ちぎって あたりに まき散らす。",
		'zh-tw': "每當沐浴陽光，身上的棉花就會膨脹。如果膨脹過了頭， 牠就會把棉花扯開到處亂撒。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ようせいのかぜ",
			'zh-tw': "妖精之風"
		},

		damage: 50,
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "G",
	evolveFrom: { ja: "モンメン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734227,
				tcgplayer: 589005,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [547]
}

export default card