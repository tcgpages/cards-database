import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "カブトプス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "えものが りくじょうせいかつを はじめたため カブトプスも りくに あがったと かんがえられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "カブト" },
	level: 56,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "げんしのこうら" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手プレイヤーは、手札から「トレーナー」を出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "きりきざむ" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698632,
				tcgplayer: 606845,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698632,
				tcgplayer: 606845,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [141],
}

export default card
