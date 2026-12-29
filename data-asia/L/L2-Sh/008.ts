import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "レッドアーマー" },
			effect: { ja: "このポケモンは、特殊エネルギーがついている相手のポケモンから、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルシザーズ" },
			damage: "30+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 669110 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669110 },
		},
	],
	rarity: "None",
	dexId: [212],
}

export default card
