import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "Yukihiro Tada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "１日 １個だけ 木の実を 食べる。 空腹に 耐えることで 心が 研ぎ澄まされていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チョップ" },
			damage: 20,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735193 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [307],
}

export default card
