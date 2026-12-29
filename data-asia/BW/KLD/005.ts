import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "バルチャイ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "手ごろな ガイコツを 見つけて おしりを 防御する 習性。 弱い ポケモンを 追いかけ回す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "するどいはね" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604845,
				cardmarket: 568944,
			},
		},
	],
	rarity: "None",
	dexId: [629],
}

export default card
