import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "いのちがけで しんらいする トレーナーを まもろうとする。 みらいを よちする ちからを もつ。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },
	level: 55,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "テレパス" },
			effect: {
				ja: "自分の番に1回使える。相手のトラッシュの「サポーター」を1枚選び、そのカードの効果を、このパワーの効果として使う（選んだカードは、トラッシュにおいたまま）。このポケモンが特殊状態なら、または、この番に、すでに別の「テレパス」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サイコロック" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手プレイヤーは、ポケパワーを使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698627,
				tcgplayer: 606832,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698627,
				tcgplayer: 606832,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [282],
}

export default card
