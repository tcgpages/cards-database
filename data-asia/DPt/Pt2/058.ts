import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },
	level: 55,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふきつなかぜ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手の番、相手プレイヤーが投げるコインは、すべてウラとしてあつかう。" },
		},
	],

	attacks: [
		{
			name: { ja: "どうちょうは" },
			damage: 40,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、相手をこんらんにする。" },
		},
		{
			name: { ja: "ふうじこめる" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ポケパワーを使えず、ポケボディーもはたらかない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678138,
				tcgplayer: 607178,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678138,
				tcgplayer: 607178,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [275],
}

export default card
