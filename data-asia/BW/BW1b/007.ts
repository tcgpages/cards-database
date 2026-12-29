import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ドレディア" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "頭の 花飾りの 香りには リラックスさせる 効果が ある。 手入れを 怠けると 枯れてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "チュリネ" },

	attacks: [
		{
			name: { ja: "はなびらのまい" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。このポケモンをこんらんにする。" },
		},
		{
			name: { ja: "リーフストーム" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の草ポケモン全員のHPを、それぞれ「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569906,
				tcgplayer: 600864,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569906,
				tcgplayer: 600864,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [549],
}

export default card
