import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "世界一 ぐうたらな ポケモン。 手が 届く 範囲の エサを 食べつくすと 居場所を 替える。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "グーパンチ" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564133,
				tcgplayer: 603526,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564133 },
		},
	],
	rarity: "Rare",
	dexId: [289],
}

export default card
