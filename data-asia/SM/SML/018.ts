import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "電気を ため込む 性質。 ピカチュウが 群れて 暮らす 森は 落雷が 絶えず 危険だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキボール" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564712 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [25],
}

export default card
