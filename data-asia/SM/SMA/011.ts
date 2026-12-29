import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "ガオガエンGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 250,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ニャヒート" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ハッスルブロー" },
			damage: "10+",
			cost: ["Fire"],
			effect: { ja: "自分のベンチの炎ポケモンの数×20ダメージ追加。" },
		},
		{
			name: { ja: "タイガースイング" },
			damage: "80+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ追加。" },
		},
		{
			name: { ja: "バーンスラムGX" },
			damage: 200,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565163,
				tcgplayer: 597568,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [727],
}

export default card
