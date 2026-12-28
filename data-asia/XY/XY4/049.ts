import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ギガイアス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "取りこんだ 太陽光線を エネルギーコアで 反応 させて 光の玉として 撃ちだしてくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガントル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "こうみつどアーマー" },
			effect: { ja: "このポケモンのHPがまんたんの状態なら、このポケモンが相手のポケモンから受けるワザのダメージは「-50」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "オーバースマッシュ" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「オーバースマッシュ」のダメージは「+40」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564007,
				tcgplayer: 603574,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564007 },
		},
	],
	rarity: "Rare",
	dexId: [526],
}

export default card
