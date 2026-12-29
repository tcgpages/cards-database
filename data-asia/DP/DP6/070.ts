import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },
	level: 52,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "こうていのオーラ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してバトルポケモンを進化させたとき、1回使える。次の相手の番、相手プレイヤーは、手札からエネルギーを出して、ポケモンにつけられない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "はがねのつばさ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "うずしお" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690629,
				tcgplayer: 608148,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690629,
				tcgplayer: 608148,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [395],
}

export default card
