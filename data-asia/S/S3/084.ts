import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ムクホーク" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "ムクホークに なると 群れから 離れて １匹で 生きていく。 強靭な 翼を 持っている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ムクバード" },

	attacks: [
		{
			name: { ja: "ハリケーンミキサー" },
			damage: 70,
			cost: ["Colorless"],
			effect: { ja: "自分の場のポケモンについているエネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
		{
			name: { ja: "ブレイブバード" },
			damage: 170,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568790 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [398],
}

export default card
