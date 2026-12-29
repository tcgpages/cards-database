import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メガルカリオZex" },
	illustrator: "REND",
	category: "Pokemon",
	hp: 330,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハドウシーカー" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札からサポートを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダンシングフィスト" },
			damage: "120+",
			cost: ["Metal", "Metal"],
			effect: { ja: "相手のバトルポケモンが「ポケモンex」なら、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735353 },
		},
	],
	regulationMark: "J",
	rarity: "Special illustration rare",
	dexId: [448],
}

export default card
