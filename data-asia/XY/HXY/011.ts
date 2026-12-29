import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤップ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "頭の房に ためこんだ 水は 栄養 たっぷり。 尻尾を使って その 水を 草木に かけている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564564,
				tcgplayer: 606204,
			},
		},
	],
	rarity: "None",
	dexId: [515],
}

export default card
