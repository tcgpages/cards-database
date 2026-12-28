import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "マルマイン",
		'zh-tw': "頑皮雷彈"
	},

	illustrator: "Scav",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: {
		ja: "電気エネルギーを 溜めこむほど 高速で 動けるようになるが そのぶん 爆発 しやすい。",
		'zh-tw': "雖然儲存的電能越多，移動的速度也會變得越快，但同時也會變得更容易爆炸。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ピッカリだま",
			'zh-tw': "光彈"
		},

		damage: 60,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "ころがりタックル",
			'zh-tw': "滾動衝撞"
		},

		damage: 90,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ビリリダマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 702904,
				tcgplayer: 588685,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [101]
}

export default card