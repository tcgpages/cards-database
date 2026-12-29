import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "１日に 食べ物を ４００キロ 食べないと 気がすまない。 食べおわると 眠ってしまう。" },
	stage: "Basic",
	level: "20",

	abilities: [
		{
			type: "Ability",
			name: { ja: "めんえき" },
			effect: { ja: "このポケモンは特殊状態にならない。（受けている特殊状態は、すべて回復する。）" },
		},
	],

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 602165,
				cardmarket: 554018,
			},
		},
	],
	rarity: "Promo",
	dexId: [143],
}

export default card
