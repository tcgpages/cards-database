import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Asako Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "砂漠に つくられた 巣穴は すり鉢の 形を しているので 落ちてしまうと 脱出不可能。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だいちのこどう" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "場にスタジアムが出ているなら、10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568750 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [328],
}

export default card
