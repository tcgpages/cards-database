import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ヤレユータン" },
	illustrator: "Minahamu",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はりたおす" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "けんじゃのしれい" },
			damage: "60×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「メガシンカex」の数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735471 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [765],
}

export default card
