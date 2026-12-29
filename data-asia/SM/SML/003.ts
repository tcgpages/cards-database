import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "羽を 包む りん粉は 猛毒。 キャタピーを 狙う とりポケモンを 見つけると ふりかけて 追い払うぞ。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 80,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564697 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [12],
}

export default card
