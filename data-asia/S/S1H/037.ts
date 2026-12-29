import { Card } from "../../../interfaces"
import Set from "../S1H"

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
			thirdParty: { tcgplayer: 568496 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [451],
}

export default card
