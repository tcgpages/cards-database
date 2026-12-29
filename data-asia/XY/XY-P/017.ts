import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴーゴート" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "ツノを 握る わずかな 違いから トレーナーの 気持ちを 読み取るので 一体となって 走れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "メェークル" },

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "フォレストプレス" },
			damage: "60+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている草エネルギーの数ぶんコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601922,
				cardmarket: 552784,
			},
		},
	],
	rarity: "Promo",
	dexId: [673],
}

export default card
