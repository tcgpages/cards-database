import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "うみのかみさま と つたえられる ポケモン。あらしのよる すがたを みたという はなしが つたえられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 80,
			cost: ["Water", "Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608605,
				cardmarket: 566206,
			},
		},
	],
	rarity: "Promo",
	dexId: [249],
}

export default card
