import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "スリーパー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "振り子のようなものを 持ち歩く。 子供に 催眠術を かけて どこかへ 連れ去る 事件があった。" },
	stage: "Stage1",
	evolveFrom: { ja: "スリープ" },

	attacks: [
		{
			name: { ja: "ハンドコントロール" },
			cost: ["Psychic"],
			effect: {
				ja: "相手の手札を見る。のぞむなら、その中からサポートを1枚選んでよい。その場合、そのサポートを相手プレイヤーに使わせる。ただし、そのサポートの効果で選ぶカードやポケモンなどは、このワザを使ったプレイヤーが決める。（使ったサポートはトラッシュする。）",
			},
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564089,
				tcgplayer: 603483,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564089 },
		},
	],
	rarity: "Uncommon",
	dexId: [97],
}

export default card
