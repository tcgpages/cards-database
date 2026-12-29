import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "人を 信じこませるのが うまい。 パントマイムで 作った 壁が 本当に 現れるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ものまね" },
			cost: ["Fairy"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、相手の手札の枚数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "ジャグリング" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562867,
				tcgplayer: 605423,
			},
		},
	],
	rarity: "None",
	dexId: [122],
}

export default card
