import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ブーピッグ",
		'zh-tw': "噗噗豬"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "げんわくダンス",
			'zh-tw': "眩目舞"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
	}, {
		name: {
			ja: "パワージェム",
			'zh-tw': "力量寶石"
		},

		damage: 120,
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

	retreat: 3,
	regulationMark: "E",
	description: { ja: "黒真珠で サイコパワーを 増幅させる。 不思議な ステップで 相手の 心を 操る。" },
	evolveFrom: { ja: "バネブー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587889,
				tcgplayer: 595738,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [326]
}

export default card