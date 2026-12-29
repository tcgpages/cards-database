import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "全身が オーラに 包まれるとき まわりの 天気が 一変する。 海や 湖に 住むという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "いやしのうた" },
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「10」回復する。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569191,
				tcgplayer: 602827,
			},
		},
	],
	rarity: "None",
	dexId: [148],
}

export default card
