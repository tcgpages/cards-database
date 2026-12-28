import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "大きな 体の 持ち主だが 木登りが 上手で 木の 上で エサを 食べたり 寝たりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	attacks: [
		{
			name: { ja: "ひきずりだす" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに50ダメージ。" },
		},
		{
			name: { ja: "ふりまわす" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563370,
				tcgplayer: 604050,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563370 },
		},
	],
	rarity: "Uncommon",
	dexId: [217],
}

export default card
