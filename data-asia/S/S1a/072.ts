import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "エースバーンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フィールドランナー" },
			effect: { ja: "場にスタジアムが出ているなら、このポケモンのにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぐれんきゃく" },
			damage: 140,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570255 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
	dexId: [815],
}

export default card
