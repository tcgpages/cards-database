import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Yukihiro Tada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "正確に 時を 告げることから 世界の ことわりを わきまえた 知恵の神様 とする 国もある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さんどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807549,
				tcgplayer: 632783,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [163],
}

export default card
