import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "ヒノヤコマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火の粉を クチバシから 飛ばして 草むらを 焦がし 驚いて 飛び出した 獲物を 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤヤコマ" },

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "20+",
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564284,
				tcgplayer: 605097,
			},
		},
	],
	rarity: "None",
	dexId: [662],
}

export default card
