import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "はがねの ツノで かたい がんばんを つきくずしながら しょくりょうの てつを さがして トンネルを ほる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },
	level: 49,

	attacks: [
		{
			name: { ja: "やまもり" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "自分のトラッシュのエネルギーをすべて、相手プレイヤーに見せる。その中に鋼の特殊エネルギーがあるなら、30ダメージを追加。見せたエネルギーはすべて、自分の山札にもどし、山札を切る。",
			},
		},
		{
			name: { ja: "ハードメタル" },
			damage: "60+",
			cost: ["Metal", "Metal", "Metal", "Metal"],
			effect: { ja: "のぞむなら、40ダメージを追加してよい。その場合、自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+40" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699101,
				tcgplayer: 605819,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699101,
				tcgplayer: 605819,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [306],
}

export default card
