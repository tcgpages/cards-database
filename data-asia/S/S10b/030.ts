import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ミュウツーV",
		'zh-tw': "超夢V"
	},

	illustrator: "Nurikabe",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ちょうねんりき",
			'zh-tw': "超念力"
		},

		damage: 50,
		cost: ["Psychic", "Colorless"]
	}, {
		name: {
			ja: "トランスブレイク",
			'zh-tw': "轉移破壞"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，改附於備戰寶可夢身上。"
		},

		damage: 160,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576707 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [150]
}

export default card