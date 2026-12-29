import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "バスラオ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "赤と 青の バスラオは すぐに ケンカするほど 仲が 悪い。 とても 乱暴な ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569873 },
		},
	],
	rarity: "None",
	dexId: [550],
}

export default card
