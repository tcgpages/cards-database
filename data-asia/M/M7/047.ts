import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "タイレーツ" },
	illustrator: "Amelicart",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ヘイチョーと 呼ばれる １匹と ヘイと 呼ばれる ５匹で ひとつ。 ヘイチョーの 命令は 絶対。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "だんけつのじん" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。名前に「タイレーツ」とつく自分のベンチポケモン全員に、山札から「基本闘エネルギー」を1枚ずつつける。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ストロングアタック" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735212 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [870],
}

export default card
