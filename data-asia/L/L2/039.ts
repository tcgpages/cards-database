import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "なさけようしゃない せいかく。 こぶんの ヤミカラスの しっぱいは ぜったいに ゆるさないと いわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },

	attacks: [
		{
			name: { ja: "かげしばり" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "ふくしゅう" },
			damage: "10+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュの悪ポケモンの枚数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669041,
				tcgplayer: 608833,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669041 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669041,
				tcgplayer: 608914,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669041 },
		},
	],
	rarity: "Rare",
	dexId: [430],
}

export default card
