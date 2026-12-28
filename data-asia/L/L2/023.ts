import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ベトベトン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "からだの せいぶんは もうどく。 うっかり ふれてしまうと ねつを だして ねこんでしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベトベター" },

	attacks: [
		{
			name: { ja: "ひきずりヘドロ" },
			cost: ["Psychic"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをどくとこんらんにする。" },
		},
		{
			name: { ja: "ついげき" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669023,
				tcgplayer: 608817,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669023 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669023,
				tcgplayer: 608898,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669023 },
		},
	],
	rarity: "Uncommon",
	dexId: [89],
}

export default card
