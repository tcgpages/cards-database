import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "カブルモ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "電気エネルギーに 反応する 不思議な 体質。 チョボマキと ともに いると 進化する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくずつき" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570276 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [588],
}

export default card
