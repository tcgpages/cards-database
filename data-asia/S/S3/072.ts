import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゾウドウ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "５トンの 荷物を もっても 平気な 力持ち ポケモン。 鼻を 使って 土を 掘る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かいりき" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568778 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [878],
}

export default card
