import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "サザンドラ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "両腕の 頭は 脳みそを 持たない。 ３つの 頭で すべてを 食べつくし 破壊してしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジヘッド" },

	attacks: [
		{
			name: { ja: "くいつくす" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "デストロイビーム" },
			damage: 90,
			cost: ["Psychic", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604874,
				cardmarket: 568984,
			},
		},
	],
	rarity: "None",
	dexId: [635],
}

export default card
