import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "もりのいぶき" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の手札の草エネルギーを1枚、自分のポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "タイムサークル" },
			damage: 30,
			cost: ["Grass", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは、相手のまたはポケモンから、ワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668791,
				tcgplayer: 608383,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668791,
				tcgplayer: 608383,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668791 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668791 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [251],
	suffix: "Prime",
}

export default card
