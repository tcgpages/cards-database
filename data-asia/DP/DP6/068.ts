import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じばけんさく" },
			effect: {
				ja: "自分の番に1回使える。自分の山札の雷ポケモンまたは鋼ポケモンを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スピードショット" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、30ダメージ。" },
		},
		{
			name: { ja: "クラッシュボルト" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690627,
				tcgplayer: 608185,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690627,
				tcgplayer: 608185,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [462],
}

export default card
