import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },
	level: 32,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ほりおこす" },
			effect: {
				ja: "自分の番に1回使える。自分の山札のカードを上から5枚見て、その中の闘エネルギーを好きなだけ選び、相手プレイヤーに見せてから、手札に加える。その後、残りのカードを山札にもどし、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぜんしんばり" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677604,
				tcgplayer: 607427,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677604 },
		},
	],
	rarity: "Rare",
	dexId: [28],
}

export default card
