import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Darkness"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "さめはだ" },
			effect: { ja: "このポケモンが、バトル場で相手のワザによるダメージを受けたとき（このポケモンがきぜつしても）、そのワザを使ったポケモンにダメージカウンターを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765732 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765732 },
		},
	],
	rarity: "Common",
	dexId: [318],
}

export default card
