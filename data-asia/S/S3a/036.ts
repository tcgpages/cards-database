import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "甲羅に 木の実を たくわえている。 襲われないように 岩の 下に こもって じっとしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やましぼり" },
			cost: ["Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、相手の山札を上からトラッシュする。" },
		},
		{
			name: { ja: "いわおとし" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571971 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [213],
}

export default card
