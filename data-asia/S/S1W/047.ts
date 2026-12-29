import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "しっぽで 汚れを 払い落す。 掃除を するときに 助かるが 潔癖症 なので 大変。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちらみ" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から1枚見て、もとにもどす。" },
		},
		{
			name: { ja: "スイープビンタ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568560 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [572],
}

export default card
