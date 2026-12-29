import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "モルフォン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "コンパン" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "どくがのかぜ" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のバトルポケモンをどくにする。ウラなら、自分のバトルポケモンをどくにする。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しびれごな" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668936,
				tcgplayer: 608621,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [49],
}

export default card
