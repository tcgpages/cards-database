import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "何匹か 集まっていると そこに 猛烈な 電気が たまり 稲妻が 落ちることが あるという。" },
	stage: "Basic",
	level: "13",

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Lightning"],
			effect: { ja: "自分の山札から雷エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602163,
				cardmarket: 554008,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
