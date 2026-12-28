import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "まやかし" },
			effect: { ja: "自分の手札が5枚なら、このポケモンがきぜつしても、相手はサイドをとれない。" },
		},
	],

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735469 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [38],
}

export default card
