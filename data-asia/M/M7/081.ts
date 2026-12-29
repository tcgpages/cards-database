import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Nurikabe",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぞうすいポンプ" },
			effect: { ja: "このポケモンがいるかぎり、自分の水ポケモンが使うワザの、相手のベンチポケモンへのダメージは「+30」される。この特性の効果は重ならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘビースプラッシュ" },
			damage: 140,
			cost: ["Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735351 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [9],
}

export default card
