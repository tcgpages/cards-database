import { Card } from "../../../interfaces"
import Set from "../PPP"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",
	level: "48",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "くらやみのかげ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。相手のバトルポケモン1匹をねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "くろいまどろみ" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番の終わりに、このワザを受けた相手をねむりにする。" },
		},
		{
			name: { ja: "ダークリゾルブ" },
			damage: 40,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手がねむりなら、自分のダメージカウンターを4個とる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613880,
				cardmarket: 566518,
			},
		},
	],
	rarity: "Promo",
	dexId: [491],
}

export default card
