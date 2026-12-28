import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "ペラップ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ベロは 人間のものに そっくり。 そのため 人間の 話す言葉を 上手に 真似ることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おんち" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604912,
				cardmarket: 569326,
			},
		},
	],
	rarity: "None",
	dexId: [441],
}

export default card
