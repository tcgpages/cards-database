import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "毒のある しっぽの ツメで 襲いかかる。 挟まれると 毒が 染みて 動けなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "スラッシュクロー" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481999,
				tcgplayer: 594968,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [451],
}

export default card
