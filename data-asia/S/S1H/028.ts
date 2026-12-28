import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ひとつの ことしか 覚えられない。 突進を はじめると 理由は どうでもよくなり すぐに 忘れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ぶちかます" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568487 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [111],
}

export default card
