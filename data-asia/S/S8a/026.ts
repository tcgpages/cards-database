import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウV-UNION"
	},

	illustrator: "5ban Graphics/Taira Akitsu/Hitoshi Ariga/Mitsuhiro Arita/AKIRA EGAWA/OOYAMA/kawayoo/Naoyo Kimura/kirisAki/Tomokazu Komiya/Kouki Saitou/Naoki Saito/Sanosuke Sakuma/Jiro Sasumo/Narumi Sato/Shibuzoh./sui/sowsow/Miki Tanaka/Saya Tsuruta/Atsuko Nishida/Yuu Nishida/Kagemaru Himeno/Masakazu Fukuda/Ryota Murayama",
	category: "Pokemon",
	hp: 300,
	types: ["Lightning"],
	stage: "V-UNION",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ポケモンV-UNIONの出し方"
		},

		effect: {
			ja: "対戦中に1回、自分の番に、自分のトラッシュにある4種類のピカチュウV-UNIONを組み合わせて、ベンチに出す。"
		}
	}, {
		name: {
			ja: "ユニオンゲイン"
		},

		effect: {
			ja: "自分のトラッシュから[L]エネルギーを2枚まで選び、このポケモンにつける。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ビリビリショック"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。"
		},

		damage: 120,
		cost: ["Lightning", "Colorless"]
	}, {
		name: {
			ja: "でんじしょうがい"
		},

		effect: {
			ja: "次の相手の番、相手は手札からグッズを出して使えない。"
		},

		damage: 150,
		cost: ["Lightning", "Lightning", "Colorless"]
	}, {
		name: {
			ja: "みんなでエレキボール"
		},

		damage: 250,
		cost: ["Lightning", "Lightning", "Colorless"]
	}, {
		name: {
			ja: "V-UNIONルール"
		},

		effect: {
			ja: "ポケモンV-UNIONがきぜつしたとき、相手はサイドを3枚とる。"
		}
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	rarity: "Triple Rare",
	dexId: [25],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577391, tcgplayer: 571818 }
		}
	]
}

export default card
