import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "バーニングブレス" },
			effect: { ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のバトルポケモンをやけどにする。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "くらいつく" },
			damage: 70,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 669091 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669091 },
		},
	],
	rarity: "None",
	dexId: [229],
}

export default card
